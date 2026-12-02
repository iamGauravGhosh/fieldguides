module Guide.Greeting (greeting) where

greeting :: String -> String
greeting "" = "Hello, stranger!"
greeting name = "Hello, " ++ name ++ "!"
