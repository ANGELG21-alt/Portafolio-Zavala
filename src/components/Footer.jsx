import CenterFocusStrongIcon from '@mui/icons-material/CenterFocusStrong'
import HandshakeIcon from '@mui/icons-material/Handshake'
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import cinco from '../assets/5.png'

function Footer () {
    return (
        <Box
            component="section"
            sx={{
                backgroundColor: '#F1C791',
                backgroundImage: `url(${cinco})`,
                backgroundSize: { xs: 'auto 380px', md: 'cover' },
                backgroundPosition: 'center top',
                backgroundRepeat: 'no-repeat',
                pt: { xs: 10, md: 12 },
                pb: 6,
                px: 2,
                color: '#1E1610'
            }}>
            <Container maxWidth="lg">

                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    mb: 4
                }}>
                    <Box sx={{
                        height: '1px',
                        flexGrow: 1,
                        backgroundColor: '#AA7C49'
                    }}/>

                    <Typography
                        variant="h4"
                        sx={{
                            fontSize: { xs: '1.6rem', md: '2.125rem' },
                            fontFamily: 'serif',
                            fontWeight: 'bold',
                            color: '#261F18'
                        }}
                    >
                        Mis Principios
                    </Typography>

                    <Box sx={{
                        height: '1px',
                        flexGrow: 1,
                        backgroundColor: '#AA7C49'
                    }}/>
                </Box>

                <Box sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: 2
                }}>

                    <Box sx={{
                        width: {xs: '45%', md: '23%'},
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        boxSizing: 'border-box',
                        borderRight: {xs: 'none', md: '1px solid #AA7C49'},
                        p: 2
                    }}>
                        <CenterFocusStrongIcon
                            sx={{fontSize: 38, color: '#805522'}}
                        />

                        <Typography sx={{
                            fontFamily: 'serif',
                            fontSize: 20,
                            color: '#805522',
                            mt: 1
                        }}>
                            Precisión
                        </Typography>

                        <Typography sx={{fontSize: 14}}>
                            En cada detalle.
                        </Typography>
                    </Box>

                    <Box sx={{
                        width: {xs: '45%', md: '23%'},
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        boxSizing: 'border-box',
                        borderRight: {xs: 'none', md: '1px solid #AA7C49'},
                        p: 2
                    }}>
                        <HandshakeIcon
                            sx={{fontSize: 38, color: '#805522'}}
                        />

                        <Typography sx={{
                            fontFamily: 'serif',
                            fontSize: 20,
                            color: '#805522',
                            mt: 1
                        }}>
                            Responsabilidad
                        </Typography>

                        <Typography sx={{fontSize: 14}}>
                            En cada compromiso.
                        </Typography>
                    </Box>

                    <Box sx={{
                        width: {xs: '45%', md: '23%'},
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        boxSizing: 'border-box',
                        borderRight: {xs: 'none', md: '1px solid #AA7C49'},
                        p: 2
                    }}>
                        <LightbulbOutlinedIcon
                            sx={{fontSize: 38, color: '#805522'}}
                        />

                        <Typography sx={{
                            fontFamily: 'serif',
                            fontSize: 20,
                            color: '#805522',
                            mt: 1
                        }}>
                            Creatividad
                        </Typography>

                        <Typography sx={{fontSize: 14}}>
                            En cada idea.
                        </Typography>
                    </Box>

                    <Box sx={{
                        width: {xs: '45%', md: '23%'},
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        boxSizing: 'border-box',
                        p: 2
                    }}>
                        <TrendingUpIcon
                            sx={{fontSize: 38, color: '#805522'}}
                        />

                        <Typography sx={{
                            fontFamily: 'serif',
                            fontSize: 20,
                            color: '#805522',
                            mt: 1
                        }}>
                            Constancia
                        </Typography>

                        <Typography sx={{fontSize: 14}}>
                            En cada proyecto.
                        </Typography>
                    </Box>

                </Box>

                <Box sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    mt: 4,
                    gap: 2
                }}>
                    <Box sx={{
                        height: '1px',
                        flexGrow: 1,
                        backgroundColor: '#AA7C49'
                    }}/>

                    <Typography sx={{
                        fontFamily: 'serif',
                        fontStyle: 'italic',
                        textAlign: 'center',
                        fontSize: {xs: 14, md: 17},
                        color: '#261F18'
                    }}>
                        Ideas, habilidades y conocimiento:
                        distintas disciplinas, una misma visión.
                    </Typography>

                    <Box sx={{
                        height: '1px',
                        flexGrow: 1,
                        backgroundColor: '#AA7C49'
                    }}/>
                </Box>

            </Container>
        </Box>
    )
}
export default Footer