import React from 'react';
import {Container} from 'reactstrap';
import {useTranslation} from 'react-i18next';
import {DataTableCard2, DateTime} from "asab_webui_components";
import {useNavigate} from "react-router";

export function TableScreen() {
    const {t} = useTranslation();
    const navigate = useNavigate();

    const loader = async ({params}) => {
        const urlParams = new URLSearchParams(params)
        const page = parseInt(urlParams.get('p') || 1)
        const limit = parseInt(urlParams.get('i') || 10)

        const response = await fetch(`https://devtest.teskalabs.com/data`);
        const result = await response.json();

        const allData = result.data || [];
        const offset = (page - 1) * limit
        const paginatedRows = allData.slice(offset, offset + limit)

        return {
            rows: paginatedRows,
            count: allData.length
        };
    };

    const columns = [
        {
            title: t('General|Name'),
            dataField: 'username',
            render: ({row}) => (
                <span
                    title={row.id}
                    style={{cursor: 'pointer', color: '#007bff', textDecoration: 'underline'}}
                    onClick={() => navigate(`/details/${row.id}`)}
                >
                    <i className="bi bi-person-fill me-1"></i>
                    {row.username}
                </span>
            ),
        },
        {
            title: t('General|Created at'),
            dataField: 'created',
            render: ({row}) => <DateTime value={row.created}/>
        },
        {
            title: 'Email',
            dataField: 'email',
            render: ({row}) => <span>{row.email}</span>
        }
    ];

    return (
        <Container fluid className="py-4">
            <DataTableCard2
                columns={columns}
                loader={loader}
                initialLimit={10}
            />
        </Container>
    );
}