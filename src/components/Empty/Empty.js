import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../Card/Card";
import "../Empty/Empty.css";

function EmptyCard() {
    return (
        <Card className="empty-card">
            <CardHeader>
                <CardTitle>🚧 Project Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
                <p>현재 새로운 프로젝트를 준비하고 있습니다.</p>
                <p>완성되는 대로 포트폴리오에 업데이트하겠습니다.🫡</p>
            </CardContent>
        </Card>
    );
}

export default React.memo(EmptyCard);
