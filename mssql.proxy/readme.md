# MS SQL Proxy

Web API для доступа к MS SQL.

По аналогии с (pg2api)[https://github.com/ukoloff/pg2api]

## .env
```
MSSQL=mssql://SNR\snr-uzhm-lansweeper:XXXXXXXXXXXX@eka2-sv-db-cl2.tech.tmk.group/lansweeperdb
DEV=1
WORKERS=2
PORT=1433
```

## Получить папку из репозитория
В текущую (пустую) папку
```sh
git clone -q -n --depth=2 --filter=tree:0 https://github.com/ukoloff/sandbox.js .
git sparse-checkout set --no-cone /mssql.proxy
git checkout -q
```
