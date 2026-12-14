import {
    Box,
    Container,
    Typography,
    Button,
    Card
} from '@mui/material';

import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import Footer from '../components/Footer';

function Contacto() {
    return (
        <>

        <Box>


            <Box sx={{
                backgroundColor: '#F1C791',
                py: { xs: 5, md: 8 }
            }}>
                <Container maxWidth="md">


                    <Box sx={{
                        textAlign: 'center',
                        mb: 5
                    }}>

                        <Typography sx={{
                            color: '#805522',
                            letterSpacing: 4,
                            fontSize: 14,
                            fontWeight: 'bold'
                        }}>
                            CONTACTO
                        </Typography>

                        <Typography
                            variant="h3"
                            sx={{
                                fontSize: { xs: '2rem', md: '3rem' },
                                fontFamily: 'serif',
                                fontWeight: 'bold',
                                color: '#1E1610',
                                mt: 1
                            }}
                        >
                            Hablemos de
                            <Box component="span"
                                sx={{ color: '#AA7C49' }}>
                                {' '}tu proyecto
                            </Box>
                        </Typography>

                        <Typography
                            variant="h6"
                            sx={{
                                fontFamily: 'serif',
                                fontStyle: 'italic',
                                color: '#805522',
                                mt: 2
                            }}
                        >
                            Escríbeme o llámame, con gusto te atiendo.
                        </Typography>

                    </Box>


                    <Box sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: 3
                    }}>

                        <Card
                            elevation={0}
                            sx={{
                                width: {xs: '100%', md: '45%'},
                                backgroundColor: '#261F18',
                                border: '1px solid #AA7C49',
                                borderRadius: 3,
                                textAlign: 'center',
                                boxSizing: 'border-box',
                                p: { xs: 3, md: 4 }
                            }}
                        >
                            <Box sx={{
                                width: 70,
                                height: 70,
                                mx: 'auto',
                                borderRadius: '50%',
                                border: '2px solid #AA7C49',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <PhoneIcon
                                    sx={{fontSize: 34, color: '#CB9F6E'}}
                                />
                            </Box>

                            <Typography sx={{
                                color: '#CB9F6E',
                                letterSpacing: 3,
                                fontSize: 13,
                                fontWeight: 'bold',
                                mt: 2
                            }}>
                                TELÉFONO
                            </Typography>

                            <Typography sx={{
                                fontFamily: 'serif',
                                fontSize: {xs: 20, md: 24},
                                color: '#F8D6A6',
                                mt: 1,
                                wordBreak: 'break-word'
                            }}>
                                444 422 2255
                            </Typography>

                            
                        </Card>

                        <Card
                            elevation={0}
                            sx={{
                                width: {xs: '100%', md: '45%'},
                                backgroundColor: '#F8D6A6',
                                border: '1px solid #AA7C49',
                                borderRadius: 3,
                                textAlign: 'center',
                                boxSizing: 'border-box',
                                p: { xs: 3, md: 4 }
                            }}
                        >
                            <Box sx={{
                                width: 70,
                                height: 70,
                                mx: 'auto',
                                borderRadius: '50%',
                                border: '2px solid #AA7C49',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <EmailIcon
                                    sx={{fontSize: 34, color: '#805522'}}
                                />
                            </Box>

                            <Typography sx={{
                                color: '#805522',
                                letterSpacing: 3,
                                fontSize: 13,
                                fontWeight: 'bold',
                                mt: 2
                            }}>
                                CORREO
                            </Typography>

                            <Typography sx={{
                                fontFamily: 'serif',
                                fontSize: {xs: 20, md: 24},
                                color: '#261F18',
                                mt: 1,
                                wordBreak: 'break-word'
                            }}>
                                angelg.yolo21@gmail.com
                            </Typography>

                            
                        </Card>

                    </Box>

                </Container>
            </Box>

        </Box>

        <Footer/>
        </>
    )
}
export default Contacto