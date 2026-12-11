import sqlite3 as sql

con = sql.connect("database/data_source.db")
cur = con.cursor()
data = cur.execute("SELECT * FROM cards").fetchall()
con.close()
f = open("public/json/cardData.json", "w")
f.write("[\n")
for row in data:
    f.write("{\n")
    f.write(
        f'"ID":{row[0]},\n"name":"{row[1]}",\n"hyperlink":"{row[2]}",\n"about":"{row[3]}",\n"image":"{row[4]}",\n"alt":"{row[5]}",\n"buttontext":"{row[6]}"\n'
    )
    if row == data[len(data) - 1]:
        f.write("}\n")
    else:
        f.write("},\n")
f.write("]\n")
f.close()


con2 = sql.connect("database/data_source.db")
cur2 = con2.cursor()
data2 = cur2.execute("SELECT * FROM upgrades").fetchall()
con2.close()
f = open("public/json/upgradeData.json", "w")

f.write("[\n")
for row in data2:
    f.write("{\n")
    f.write(
        f'"id":{row[0]},\n"monkeyname":"{row[1]}",\n"category":"{row[2]}",\n"u1xx":"{row[3]}",\n"u2xx":"{row[4]}",\n"u3xx":"{row[5]}",\n"u4xx":"{row[6]}",\n"u5xx":"{row[7]}",\n"ux1x":"{row[8]}",\n"ux2x":"{row[9]}",\n"ux3x":"{row[10]}",\n"ux4x":"{row[11]}",\n"ux5x":"{row[12]}",\n"uxx1":"{row[13]}",\n"uxx2":"{row[14]}",\n"uxx3":"{row[15]}",\n"uxx4":"{row[16]}",\n"uxx5":"{row[17]}",\n"Paragon":"{row[18]}"\n'
    )
    if row == data2[len(data2) - 1]:
        f.write("}\n")
    else:
        f.write("},\n")
f.write("]\n")

f.close()


con2 = sql.connect("database/data_source.db")
cur2 = con2.cursor()
data2 = cur2.execute("SELECT * FROM bloondlerounds").fetchall()
con2.close()
f = open("public/json/bloondleData.json", "w")

f.write("[\n")
for row in data2:
    f.write("{\n")
    f.write(
        f'"id":{row[0]},\n"hint1":"{row[1]}",\n"hint2":{row[2]},\n"hint3":{row[3]},\n"hint4":{row[4]},\n"hint5":"{row[5]}"\n'
    )
    if row == data2[len(data2) - 1]:
        f.write("}\n")
    else:
        f.write("},\n")
f.write("]\n")

f.close()


con3 = sql.connect("database/data_source.db")
cur3 = con3.cursor()
data3 = cur3.execute("SELECT * FROM upgradeLeaderboard ORDER BY score ASC").fetchall()
con3.close()
f = open("public/json/leaderboardData.json", "w")

f.write("[\n")
for row in data3:
    f.write("{\n")
    f.write(
        f'"id":{row[0]},\n"username":"{row[1]}",\n"score":{row[2]},\n"date":"{row[3]}"\n'
    )
    if row == data3[len(data3) - 1]:
        f.write("}\n")
    else:
        f.write("},\n")
f.write("]\n")

f.close()
