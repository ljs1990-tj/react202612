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

router.get('/job-list', async (req, res) => {
  const { } = req.query;
  try {
    let query = `
        SELECT DISTINCT JOB FROM EMP
    `
    const result = await connection.execute(query);
    // console.log(result);
    const columnNames = result.metaData.map(column => column.name);
    // 쿼리 결과를 JSON 형태로 변환
    const rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환

      return row[0];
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

router.get('/:empNo', async (req, res) => {
  const { empNo } = req.params;
  try {
    let query = `
        SELECT * FROM EMP WHERE EMPNO = ${empNo}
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
        info : rows[0]
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).json({success : false});
  }
});

router.delete('/:empNo', async (req, res) => {
  const { empNo } = req.params;
  
  try {
    await connection.execute(
      `DELETE FROM EMP WHERE EMPNO = :empNo`,
      [empNo],
      { autoCommit: true }
    );
    res.json({
        success : true
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

router.post('/', async (req, res) => {
  const { empNo, eName, job, sal, deptNo } = req.body;

  try {
    await connection.execute(
      `INSERT INTO EMP(EMPNO, ENAME, JOB, SAL, DEPTNO) VALUES(:empNo, :eName, :job, :sal, :deptNo)`,
      [ empNo, eName, job, sal, deptNo ],
      { autoCommit: true }
    );
    res.json({
        result : "success",
        message : "추가되었습니다."
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

router.put('/:empNo', async (req, res) => {
  const { empNo } = req.params;
  const { eName, job, sal, deptNo } = req.body;

  try {
    await connection.execute(
      `UPDATE EMP SET ENAME = :eName, JOB = :job, SAL = :sal, DEPTNO = :deptNo WHERE EMPNO = :empNo`,
      [ eName, job, sal, deptNo, empNo ],
      { autoCommit: true }
    );
    res.json({
        result : "success",
        message : "추가되었습니다."
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});


module.exports = router;