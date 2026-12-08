.PHONY: updatedb

updatedb: cleandb
	cd resources/; \
	wget https://github.com/f1db/f1db/releases/latest/download/f1db-sqlite.tgz; \
	tar xvf f1db-sqlite.tgz; \
	mv package/data/f1db.db f1db.db; \
	/bin/rm package/ *tgz -rfv; \
	cd ..; \

cleandb:
	echo "removing existing DB in resources/f1db.db"; \
	/bin/rm resources/package/ resources/f1db* -rfv
