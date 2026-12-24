import { useEffect, useState } from 'react';
import {
    Alert, Box, Button, FormControl, FormControlLabel, FormLabel,
    IconButton, InputAdornment, Paper, Radio, RadioGroup, Stack,
    TextField, Typography
} from '@mui/material';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { useNavigate } from 'react-router-dom';
// 모든 입력창에 적용할 공통 디자인입니다.
const inputStyle = {
    '& .MuiOutlinedInput-root': {
        borderRadius: '14px',
        backgroundColor: '#f8f9fd',
        transition: 'all 0.2s',
        '& fieldset': { borderColor: '#e4e7f0' },
        '&:hover fieldset': { borderColor: '#a5a6ee' },
        '&.Mui-focused': { backgroundColor: '#fff' },
        '&.Mui-focused fieldset': { borderColor: '#6657e8' }
    },
    '& .MuiInputLabel-root.Mui-focused': { color: '#6657e8' }
};

function Register({ onRegister }) {
    const navigate = useNavigate();
    // 사용자가 입력한 4가지 값을 각각 저장합니다.
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [gender, setGender] = useState('');

    // 비밀번호를 화면에서 보여줄지 결정합니다.
    const [showPassword, setShowPassword] = useState(false);
    const [notice, setNotice] = useState(false);

    const [idCheck, setIdCheck] = useState(true);

    // 회원가입 버튼을 누르면 실행됩니다.
    const fnRegister = (e) => {
        e.preventDefault(); // 화면이 새로고침되는 것을 막습니다.

        // 입력한 4가지 값을 하나의 객체로 모읍니다.
        const user = { userId, password, name, gender };

        // 부모 컴포넌트에서 전달한 회원가입 함수가 있으면 실행합니다.
        // 나중에 이 함수에서 fetch 또는 axios로 서버에 전달할 수 있습니다.
        if (onRegister) {
            onRegister(user);
        } else {
            // 아직 서버와 연결하지 않은 상태임을 알려줍니다.
            setNotice(true);
        }
    };

    useEffect(()=>{
        fetch(`http://localhost:3000/user/check?userId=${userId}`)
            .then(res => res.json())
            .then(data => {
                setIdCheck(data.result);
            });
    }, [userId]);

    return (
        // 전체 화면: 부드러운 그라데이션 배경
        <Box sx={{
            minHeight: '100dvh', boxSizing: 'border-box',
            display: 'grid', placeItems: 'center', px: 2, py: { xs: 3, sm: 5 },
            background: 'radial-gradient(ellipse at 15% 15%, #e1dcff 0%, transparent 48%), radial-gradient(ellipse at 90% 90%, #ccebf5 0%, transparent 45%), #f5f6fc'
        }}>
            {/* 가운데 흰색 회원가입 카드 */}
            <Paper elevation={0} sx={{
                width: '100%', maxWidth: 470, boxSizing: 'border-box',
                p: { xs: 3, sm: 4.5 }, borderRadius: { xs: '24px', sm: '30px' },
                border: '1px solid rgba(255,255,255,0.9)',
                boxShadow: '0 24px 80px rgba(62, 53, 124, 0.14)'
            }}>
                {/* 회원가입 제목과 아이콘 */}
                <Stack alignItems="center" spacing={1} sx={{ mb: 4 }}>
                    <Box sx={{
                        width: 62, height: 62, borderRadius: '20px', display: 'grid',
                        placeItems: 'center', color: 'white',
                        background: 'linear-gradient(135deg, #9182fb, #6150dc)',
                        boxShadow: '0 8px 22px rgba(102,87,232,0.3)', mb: 1
                    }}>
                        <PersonAddAlt1RoundedIcon sx={{ fontSize: 30 }} />
                    </Box>
                    <Typography component="h1" sx={{
                        fontSize: 30, fontWeight: 800, color: '#20213a',
                        letterSpacing: '-1.5px'
                    }}>
                        회원가입
                    </Typography>
                    <Typography sx={{ fontSize: 14, color: '#74788c' }}>
                        아래 정보를 입력하여 계정을 만들어 주세요.
                    </Typography>
                </Stack>

                {/* form을 사용하면 Enter 키로도 회원가입할 수 있습니다. */}
                <Box component="form" onSubmit={fnRegister}>
                    <Stack spacing={2.5}>
                        {/* 1. 아이디 입력창 */}
                        <TextField fullWidth required label="아이디"
                            placeholder="사용할 아이디를 입력하세요"
                            value={userId} onChange={(e) => setUserId(e.target.value)}
                            autoComplete="username" sx={inputStyle} />
                        <Typography sx={{ fontSize: 14, color: userId.length >= 4 && idCheck ? "blue" : "red" }}>
                            {userId != "" && (userId.length < 4 ? "아이디는 4글자이상 입니다." : idCheck ? "사용 가능한 아이디 입니다." : "이미 사용중인 아이디 입니다.")}
                        </Typography>
                        
                        {/* 2. 비밀번호 입력창: 눈 모양 버튼으로 표시/숨김 */}

                        <TextField fullWidth required label="비밀번호"
                            placeholder="비밀번호를 입력하세요"
                            type={showPassword ? 'text' : 'password'}
                            value={password} onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password" sx={inputStyle}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton type="button" edge="end"
                                                aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                                                onClick={() => setShowPassword(!showPassword)}
                                                onMouseDown={(e) => e.preventDefault()}>
                                                {showPassword ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }
                            }} />

                        {/* 3. 이름 입력창 */}
                        <TextField fullWidth required label="이름"
                            placeholder="이름을 입력하세요"
                            value={name} onChange={(e) => setName(e.target.value)}
                            autoComplete="name" sx={inputStyle} />

                        {/* 4. 성별 선택: 남성 또는 여성 중 하나를 선택합니다. */}
                        <FormControl required>
                            <FormLabel id="register-gender-label" sx={{
                                color: '#47485d', fontSize: 14, fontWeight: 700, mb: 1,
                                '&.Mui-focused': { color: '#6657e8' }
                            }}>성별</FormLabel>
                            <RadioGroup row name="gender" aria-labelledby="register-gender-label"
                                value={gender} onChange={(e) => setGender(e.target.value)}
                                sx={{ flexWrap: 'nowrap', gap: 1.5 }}>
                                {[{ value: 'M', label: '남성' }, { value: 'F', label: '여성' }].map((item) => (
                                    <FormControlLabel key={item.value} value={item.value}
                                        control={<Radio required sx={{
                                            color: '#adb1c4', '&.Mui-checked': { color: '#6657e8' }
                                        }} />}
                                        label={item.label}
                                        sx={{
                                            flex: 1, m: 0, minWidth: 0, minHeight: 54,
                                            border: '1px solid', borderRadius: '14px',
                                            borderColor: gender === item.value ? '#8070ef' : '#e4e7f0',
                                            backgroundColor: gender === item.value ? '#f0edff' : '#f8f9fd',
                                            color: gender === item.value ? '#5343c9' : '#57596d',
                                            transition: 'all 0.2s',
                                            '&:hover': { borderColor: '#a5a6ee' },
                                            '& .MuiFormControlLabel-label': { fontWeight: 600, fontSize: 14 }
                                        }} />
                                ))}
                            </RadioGroup>
                        </FormControl>

                        {/* 회원가입 버튼 */}
                        <Button type="submit" fullWidth variant="contained" disableElevation
                            onClick={()=>{
                                if(password.length < 4){
                                    alert("비밀번호 4글자이상!");
                                    return;
                                }
                                // console.log(userId, password, name, gender);
                                fetch(`http://localhost:3000/user/join`, {
                                    method : "POST",
                                    headers : {"Content-type" : "application/json"},
                                    body : JSON.stringify({
                                        userId, pwd : password, userName : name, gender
                                    }) 
                                })
                                    .then(res => res.json())
                                    .then(data => {
                                        alert("가입 ㅊㅋ");
                                        navigate("/login");

                                    })
                            }}
                            sx={{
                                py: 1.7, borderRadius: '14px', fontSize: 16, fontWeight: 700,
                                textTransform: 'none', color: '#fff',
                                background: 'linear-gradient(100deg, #7866f0, #5c4bd7)',
                                boxShadow: '0 8px 20px rgba(102,87,232,0.25)',
                                transition: 'all 0.2s',
                                '&:hover': {
                                    background: 'linear-gradient(100deg, #6957e5, #5140ca)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 12px 24px rgba(102,87,232,0.32)'
                                }
                            }}>
                            가입하기
                        </Button>
                        {notice && <Alert severity="info" sx={{ borderRadius: '12px' }}>
                            입력 확인이 완료되었습니다. 실제 가입은 서버 연결 후 가능합니다.
                        </Alert>}
                    </Stack>
                </Box>
            </Paper>
        </Box>
    );
}

export default Register;
