import http.server,functools,sys
d=sys.argv[1];p=int(sys.argv[2])
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=d)
http.server.ThreadingHTTPServer(('127.0.0.1',p),h).serve_forever()
