import React, {useEffect, useState} from "react";
import {Badge, Button, Card, CardBody, CardText, CardTitle, Col, Container, Row} from "reactstrap";

export function CustomScreen() {
    const [repos, setRepos] = useState([])
    const username = 'IvaninLev'

    useEffect(() => {
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setRepos(data);
            })
            .catch(err => console.error('Error fetching', err));
    }, []);

    return (
        <Container class="py-4">
            <div className="d-flex align-items-center mb-4">
                <i className="bi bi-github fs-2 me-3"></i>
                <div>
                    <h2 className="mb-0"> My git projects </h2>
                </div>
            </div>
            <Row>
                {repos.map(repo => (
                    <Col md="4" className="my-4" key={repo.id}>
                        <Card className="h-100 shadow-sm border-1">
                            <CardBody class="d-flex flex-column">
                                <div className="mb-2">
                                    <Badge color="dark" pill className="me-2">
                                        {repo.language || 'code'}
                                    </Badge>
                                    <Badge color="info" pill outline="true">
                                        ★ {repo.stargazers_count}
                                    </Badge>
                                </div>
                                <CardTitle tag="h5" className="fw-bold">
                                    {repo.name}
                                </CardTitle>
                                <p className="text-muted small flex-grow-1">
                                    {repo.description || 'no description'}
                                </p>
                                <Button
                                outline="true"
                                color="primary"
                                size="sm"
                                href={repo.html_url}
                                target="_blank"
                                className="mt-2"
                                >
                                    View on git <i className="bi bi-box-arrow-right ms-1"></i>
                                </Button>
                            </CardBody>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>

    );
}