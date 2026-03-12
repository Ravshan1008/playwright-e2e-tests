PLAYWRIGHTUSTABOR/
├─ certs/
│ ├─ ustabor*new.p12
│ └─ out/
│ └─ ustabor.pem
├─ tests/
│ ├─ админ*панель/
│ │ └─ adminPanel.spec.js
│ ├─ каталог*мастеров/
│ │ └─ plumbing.spec.js
│ └─ общая*функциональность/
│ └─ playwrightUsta.spec.js
├─ test-results/
├─ package.json
├─ package-lock.json
└─ playwright.config.mjs

Для корректной работы тестов необходимо:
1.Установленный Node.js (LTS версия)

    2.Доступ к репозиторию проекта

    3.Клиентский сертификат ustabor_new.p12

    4.Пароль от клиентского сертификата ('Test123')

Установка (один раз)
перейти в корневую папку проекта и выполнить:
npm install
npx playwright install

В связи с использованием устаревших криптографических алгоритмов, запуск Node.js осуществляется с параметром
(Сертификат, который используется в проекте, создан по старым правилам шифрования,
современный Node.js по умолчанию отказывается с ним работать,
поэтому Node.js нужно специально разрешить работу с такими алгоритмами.):

    --openssl-legacy-provider

!!!! Запуск тестов на macOS: !!!!
Перед запуском необходимо открыть Terminal и перейти в директорию проекта.
Запуск всех тестов:
NODE_OPTIONS=--openssl-legacy-provider CERT_PASSPHRASE=Test123 npx playwright test

!!!! Запуск тестов на WINDOWS: !!!!
Вариант 1: Command Prompt (cmd)

    После перехода в корневую папку проекта необходимо выполнить:
        set NODE_OPTIONS=--openssl-legacy-provider
        set CERT_PASSPHRASE=Test123
        npx playwright test

    Запуск всех тестов проекта:
        npx playwright test

    Запуск всех тестов конкретной папки:
        npx playwright test "tests\названиеПапки"

    Запуск конкретного теста:
        npx playwright test "tests\названиеПапки\названиеТеста.spec.js"


    Вариант 2: PowerShell
        $env:NODE_OPTIONS="--openssl-legacy-provider"
        $env:CERT_PASSPHRASE="ПАРОЛЬ_СЕРТИФИКАТА"
        npx playwright test
