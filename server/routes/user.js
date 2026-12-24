const express = require('express');
const bcrypt = require("bcrypt");
const router = express.Router();

let connection;
router.setConnection = (conn) => {
    connection = conn;
}

const saltRounds = 10;

router.post('/join', async (req, res) => {
    
  const { userId, pwd, userName, gender } = req.body;
  const hashPwd = await bcrypt.hash(pwd, saltRounds);
    
  try {
    await connection.execute(
      `INSERT INTO TBL_USER(USERID, PWD, NAME, GENDER, STATUS) VALUES(:userId, :hashPwd, :userName, :gender, 'C')`,
      [userId, hashPwd, userName, gender],
      { autoCommit: true }
    );
    res.json({
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

router.post('/login', async (req, res) => {
  const { userId, pwd } = req.body;
  try {
    let query = `
        SELECT * FROM TBL_USER WHERE USERID = '${userId}'
    `
    const result = await connection.execute(query);
    const columnNames = result.metaData.map(column => column.name);
    // 쿼리 결과를 JSON 형태로 변환
    const rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
      const obj = {};
      columnNames.forEach((columnName, index) => {
        obj[columnName] = row[index];
      });
      return obj;
    });
    let message = "";
    if(rows.length > 0){
      let match = await bcrypt.compare(pwd, rows[0].PWD);
      if(match){
        message = "로그인 성공!";
      } else {
        message = "비밀번호를 확인해주세요.";
      }
    } else {
      message = "없는 아이디 입니다."
    }

    res.json({
        success : true,
        message : message
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).json({success : false});
  }
});

router.get('/check', async (req, res) => {
  const { userId } = req.query;

  try {
    let query = `SELECT * FROM TBL_USER WHERE USERID = '${userId}'`;
    const result = await connection.execute(query);
    const columnNames = result.metaData.map(column => column.name);
    // 쿼리 결과를 JSON 형태로 변환
    const rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
      const obj = {};
      columnNames.forEach((columnName, index) => {
        obj[columnName] = row[index];
      });
      return obj;
    });
    
    let message = "";
    let checkResult = false;

    if(rows.length > 0){
        message = "이미 사용중인 아이디 입니다.";
    } else {
        message = "사용 가능한 아이디 입니다.";
        checkResult = true;
    }

    res.json({
        result : checkResult,
        message : message
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

module.exports = router;