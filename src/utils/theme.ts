import { createTheme } from '@mui/material/styles';

export const customTheme = createTheme({
    components: {
        MuiDialog: {
            styleOverrides: {
                paper: {
                    maxWidth: '420px',
                    maxHeight: '300px',
                    width: '100%',
                    padding: '0',
                    borderRadius: 10,
                    lineHeight: '1.45',
                },
            },
        },
        MuiDialogTitle: {
            styleOverrides: {
                root: {
                    padding: '8px 24px 8px 24px',
                    color: '#45c08a',
                    fontSize: '1.25rem',
                    fontWeight: '500',
                    cursor: 'move',
                },
            },
        },
        MuiDialogContent: {
            styleOverrides: {
                root: {
                    padding: '8px 24px 8px 24px',
                    '& .MuiSvgIcon-root': {
                        fontSize: '1.65rem',
                        color: '#0000008a',
                    }
                },
            },
        },
        MuiDialogActions: {
            styleOverrides: {
                root: {
                    padding: 4,
                    justifyContent: 'flex-end',
                    gap: '8px',
                },
            },
        },
        MuiTable: {
            styleOverrides: {
                root: {
                    borderCollapse: 'collapse',
                },
            },
        },
        MuiTableRow: {
            styleOverrides: {
                hover: {
                    '&:hover': {
                        backgroundColor: '#45c08a',
                    }
                }
            }
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    padding: '6px 0px',
                    minWidth: '120px',
                    fontWeight: '400',
                    borderRadius: '7.5px',
                    '&:not(:first-of-type)': {
                        paddingLeft: 10,
                    },
                    '& .MuiSvgIcon': {
                        padding: 0,
                    },
                    '&:last-child': {
                        paddingRight: 0
                    }
                },

                head: {
                    paddingTop: 0,
                    paddingBottom: 0,
                    color: '#0000008a',
                    fontSize: '1rem',
                    fontWeight: 500,
                    '&:not(:first-of-type)': {
                        paddingLeft: 10,
                    },
                    '& .MuiSvgIcon': {
                        padding: 0,
                    },
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                input: {
                    padding: '3px 1.5px 3px 1.5px',
                    fontSize: '0.815rem',
                    fontWeight: 400,
                },

            },

        },
        MuiButton: {
            styleOverrides: {
                root: {
                    padding: '6px 16px',
                    backgroundColor: '#0000008a',
                    color: '#fff',
                    lineHeight: 1.05,
                    fontSize: '0.815rem',
                    fontWeight: 500,
                }
            },
            variants: [
                {
                    props: { variant: 'save', },
                    style: {
                        backgroundColor: '#45c08a',
                        lineHeight: 1.5,
                    },

                },
                {
                    props: { variant: 'cancel', },
                    style: {
                        backgroundColor: '#45c08a',
                        lineHeight: 1.5,
                    },

                },
                {
                    props: { variant: 'import', },
                    style: {
                        backgroundColor: '#45c08a',
                        lineHeight: 1.5,
                    }
                },
                {
                    props: { variant: 'export', },
                    style: {
                        backgroundColor: '#0000008a',
                        lineHeight: 1.5,
                    }
                }

            ]
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    width: '16px',
                    height: '16px',
                    padding: 0,
                    color: '#0000008a',
                    '&:hover': {
                        backgroundColor: 'rgba(0, 0, 0, 0.04)'
                    }
                },
            },
        },
        MuiSvgIcon: {
            styleOverrides: {
                root: {
                    padding: 0,
                    fontSize: '0.8rem',
                },
            },
        },
        MuiTypography: {
            styleOverrides: {
                root: {
                    display: 'flex',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    color: '#45c08a',
                   
                }
            }
        },
        MuiToolbar: {
            styleOverrides: {
                root: {
                    display: 'flex',
                    alignItems: 'center',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    margin: 0

                }
            }
        },
    }
})
