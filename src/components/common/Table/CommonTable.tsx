"use client";

import {ReactNode} from "react";

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

type Props = {
    headers: string[]
    children: ReactNode
}

export default function CommonTable({headers, children}: Props) {
    return (
        <TableContainer component={Paper} sx={{ width: "100%", overflowX: "hidden" }}>
            <Table
                sx={{
                    width: "100%",
                    tableLayout: "fixed",
                    "& .MuiTableCell-root": {
                        px: { xs: 0.5, sm: 2 },
                        overflowWrap: "anywhere",
                    },
                }}
                aria-label="simple table"
            >

                <TableHead>
                    <TableRow>
                        {headers.map((header) => (
                            <TableCell 
                                key={header} 
                                align="center" 
                                style={{color: "white", backgroundColor: "gray"}}
                            >
                                {header}
                            </TableCell>
                        ))}
                    </TableRow>
                    
                </TableHead>

                <TableBody>
                    {children}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
