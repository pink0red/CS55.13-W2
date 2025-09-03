//CS55.13-W2

const httpmod = require("http");

const fsmod = require("fs").promises;

const act = function(filename, filetype, res){
    fsmod.readFile(filename)
        .then(contents => {
                res.writeHead(200, { "Content-Type": filetype });
                res.end(contents);
            });
}

const heylisten = function (req, res) {
    console.log(req.url);
    if (req.url === '/') {
        act(__dirname + "/pangolin.html", "text/html; charset=UTF-8", res);
    } else {
        act(__dirname + "/pangolin.json", "application/json; charset UTF-8", res);
    }
}
let w2server = httpmod.createServer(
    heylisten
);

w2server.listen(8080, "127.0.0.1");
