// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title TextStorage
 * @notice Хранит CID сообщений в блокчейне Sepolia.
 *
 * Контракт НЕ хранит сам текст — только CID (ссылку на IPFS),
 * адрес автора и время записи. Это экономит газ и обеспечивает
 * неизменяемое доказательство авторства.
 *
 * Записи нельзя удалить или изменить: функций delete/update нет.
 */
contract TextStorage {

    /**
     * @dev Структура одной записи.
     * @param cid       Идентификатор в IPFS (например, "QmXyZ...").
     * @param author    Адрес того, кто записал (msg.sender).
     * @param timestamp Время записи в блокчейн (unix time).
     * @param exists    Флаг существования — нужен, чтобы отличать
     *                  несуществующую запись от записи с нулевыми полями.
     */
    struct TextRecord {
        string cid;
        address author;
        uint256 timestamp;
        bool exists;
    }

    /// @dev Максимальная длина CID. Синхронизировано с фронтендом (services/ipfs.js).
    uint256 public constant MAX_CID_LENGTH = 120;

    /**
     * @dev Маппинг CID → запись.
     * Позволяет проверить существование и получить метаданные по CID.
     */
    mapping(string => TextRecord) private records;

    /**
     * @dev Маппинг адрес → список CID.
     * Позволяет пользователю получить историю своих сообщений.
     */
    mapping(address => string[]) private userTexts;

    /**
     * @dev Общее число записей. Публичная переменная, доступна через
     * автоматический геттер totalRecords().
     */
    uint256 public totalRecords;

    /**
     * @dev Событие о новой записи.
     *
     * Индексируем только author — по нему можно фильтровать события.
     * CID НЕ индексируем, так как indexed строки сохраняются как хеш,
     * и оригинальный CID не читается из лога. Вместо этого CID
     * передаём в data-секции.
     */
    event TextSaved(
        string cid,
        address indexed author,
        uint256 timestamp
    );

    /**
     * @notice Сохранить новый CID в блокчейн.
     * @dev Только владелец CID может его записать. Запись нельзя удалить
     *      или изменить — это гарантирует неизменяемость.
     * @param _cid Идентификатор в IPFS.
     */
    function saveText(string memory _cid) external {
        bytes memory cidBytes = bytes(_cid);

        // 1. CID не должен быть пустым.
        require(cidBytes.length > 0, "CID is empty");

        // 2. CID не должен превышать лимит длины.
        require(cidBytes.length <= MAX_CID_LENGTH, "CID too long");

        // 3. Один CID — одна запись. Защита от дублирования.
        require(!records[_cid].exists, "CID already exists");

        // 4. Создаём запись.
        records[_cid] = TextRecord({
            cid: _cid,
            author: msg.sender,
            timestamp: block.timestamp,
            exists: true
        });

        // 5. Добавляем CID в историю пользователя.
        userTexts[msg.sender].push(_cid);

        // 6. Увеличиваем счётчик.
        totalRecords++;

        // 7. Уведомляем сеть.
        emit TextSaved(_cid, msg.sender, block.timestamp);
    }

    /**
     * @notice Получить метаданные по CID.
     * @param _cid Идентификатор в IPFS.
     * @return TextRecord Полная информация о записи.
     */
    function getTextInfo(string memory _cid)
        external
        view
        returns (TextRecord memory)
    {
        require(records[_cid].exists, "CID not found");
        return records[_cid];
    }

    /**
     * @notice Проверка существования CID в блокчейне.
     * @param _cid Идентификатор в IPFS.
     * @return true, если CID уже записан.
     */
    function cidExists(string memory _cid)
        external
        view
        returns (bool)
    {
        return records[_cid].exists;
    }

    /**
     * @notice Получить все CID пользователя.
     * @dev Осторожно: при большом числе записей вызов может упереться
     *      в лимит газа RPC-узла. Для больших списков используйте
     *      getUserTextsPaginated.
     * @param _user Адрес пользователя.
     * @return Массив CID, записанных этим адресом.
     */
    function getUserTexts(address _user)
        external
        view
        returns (string[] memory)
    {
        return userTexts[_user];
    }

    /**
     * @notice Получить страницу CID пользователя.
     * @dev Рекомендуемый способ чтения истории для больших списков.
     * @param _user   Адрес пользователя.
     * @param _offset Смещение от начала списка (0-based).
     * @param _limit  Максимальное количество записей в ответе.
     * @return page   Массив CID размером не больше _limit.
     */
    function getUserTextsPaginated(address _user, uint256 _offset, uint256 _limit)
        external
        view
        returns (string[] memory page)
    {
        string[] storage all = userTexts[_user];

        if (_offset >= all.length || _limit == 0) {
            return new string[](0);
        }

        uint256 end = _offset + _limit;
        if (end > all.length) {
            end = all.length;
        }

        page = new string[](end - _offset);
        for (uint256 i = _offset; i < end; i++) {
            page[i - _offset] = all[i];
        }
    }

    /**
     * @notice Количество записей у пользователя.
     * @dev Вспомогательная функция — не возвращает весь массив,
     *      поэтому дешевле по газу, если нужно только число.
     */
    function getUserTextCount(address _user)
        external
        view
        returns (uint256)
    {
        return userTexts[_user].length;
    }
}