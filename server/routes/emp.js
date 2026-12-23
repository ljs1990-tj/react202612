const express = require('express');
const router = express.Router();

let connection;
router.setConnection = (conn) => {
    connection = conn;
}

router.get('/', async (req, res) => {
  const { } = req.query;
  try {
    let query = `
        SELECT * FROM EMP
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

    res.json({
        success : true,
        list : rows
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).json({success : false});
  }
});

module.exports = router;