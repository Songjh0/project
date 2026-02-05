var jwt = require('jsonwebtoken');
var dotenv = require('dotenv');

dotenv.config();

var token = jwt.sign({ foo: 'bar' }, process.env.PRIVATE_KEY);
// token 생성 = jwt 서명 완료 (페이로드, 나만의 암호키) + SHA256 알고리즘 적용
console.log(token);

// token 검증
// 만약 검증에 성공하면, 페이로드 값 확인 가능
var decoded = jwt.verify(token, process.env.PRIVATE_KEY);
console.log(decoded);