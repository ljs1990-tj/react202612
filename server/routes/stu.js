const express = require('express');
const router = express.Router();

let connection;
router.setConnection = (conn) => {
    connection = conn;
}

// 전체 목록
router.get("/", async (req, res) => {
    const { } = req.query;
    try {
        let query = `SELECT * FROM STU`;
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
            list : rows,
            success : true
        })
    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})
// 특정 데이터 조회( stuNo 학번 학생 조회 )
router.get("/:stuNo", async (req, res) => {
    try {

    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})

// 학생 삽입
router.post("/", async (req, res) => {
    try {

    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})
// 학생 정보 수정
router.put("/:stuNo", async (req, res) => {
    try {

    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})
// 학생 삭제
router.delete("/:stuNo", async (req, res) => {
    try {

    } catch (error) {
        console.error("error => ", error);
        res.status(500).json({ success: false });
    }
})

module.exports = router;