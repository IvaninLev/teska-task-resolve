import React, {useEffect, useState} from 'react';
import {Button, Card, CardBody, Col, Container, Row} from "reactstrap";
import {useNavigate, useParams} from "react-router";
import {DateTime} from "asab_webui_components";
import {useTranslation} from "react-i18next";

export function UserDetails() {
    const {id} = useParams();
    const [user, setUser] = useState(null)
    const {t} = useTranslation()
    const [error, setError] = useState(null);
    const navigate = useNavigate()

    const back = () => {
        navigate(-1)
    }

    useEffect(() => {
        fetch(`https://devtest.teskalabs.com/detail/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(t('General| Failed to load rows to the data table'))
                }
                return res.json()
            })
            .then(data => {
                setUser(data);
                setError(null)
            })
            .catch((err) => {
                setError(err.message);
            })

    }, [id,t])

    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!user) return <div className="p-5 text-center">{t('General|Loading...')}</div>
    return (
        <Container>

            <Button color="secondary" onClick={back}>{t('General|Back')}</Button>
            <Card>
                <CardBody>
                    <Row>
                        <Col sm="3" className="text-muted">id</Col>
                        <Col sm="9" className="fw-bold">{user?.id}</Col>
                    </Row>
                    <hr/>
                    <Row>
                        <Col sm="3" className="text-muted">{t('General|Name')}</Col>
                        <Col sm="9" className="fw-bold">{user?.username}</Col>
                    </Row>
                    <hr/>
                    <Row>
                        <Col sm="3" className="text-muted">email</Col>
                        <Col sm="9" className="fw-bold">{user?.email}</Col>
                    </Row>
                    <hr/>
                    <Row>
                        <Col sm="3" className="text-muted">Address</Col>
                        <Col sm="9" className="fw-bold">{user?.address}</Col>
                    </Row>
                    <hr/>
                    <Row>
                        <Col sm="3" className="text-muted">{t('General|Created at')}</Col>
                        <Col sm="9">
                            {user?.created ? <DateTime value={user.created}/> : '-'}
                        </Col>
                    </Row>
                    <hr/>
                    <Row>
                        <Col sm="3" className="text-muted">{t('General|Modified at')}</Col>
                        <Col sm="9">
                            {user?.last_sign_in ? <DateTime value={user.last_sign_in}/> : '-'}
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </Container>
    );
}
