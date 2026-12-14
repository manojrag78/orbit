import React, { useState } from 'react'
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Input,
  Label,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Progress,
} from '@orbit-ui/react'
import { applyTheme } from '@orbit-ui/themes'

export function App() {
  const [dark, setDark] = useState(false)

  const toggleTheme = (checked: boolean) => {
    setDark(checked)
    applyTheme(checked ? 'dark' : 'light')
  }

  return (
    <div
      style={{ maxWidth: 960, margin: '0 auto', padding: '2rem', fontFamily: 'var(--font-sans)' }}
    >
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>ORBIT Playground</h1>
          <p style={{ color: 'hsl(var(--muted-foreground))' }}>
            Build beautifully. Ship confidently.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Label htmlFor="theme-switch">Dark Mode</Label>
          <Switch id="theme-switch" checked={dark} onCheckedChange={toggleTheme} />
        </div>
      </header>

      <Tabs defaultValue="buttons">
        <TabsList>
          <TabsTrigger value="buttons">Buttons & Badges</TabsTrigger>
          <TabsTrigger value="inputs">Inputs & Progress</TabsTrigger>
          <TabsTrigger value="cards">Cards</TabsTrigger>
        </TabsList>

        <TabsContent value="buttons">
          <Card>
            <CardHeader>
              <CardTitle>Buttons & Badges</CardTitle>
              <CardDescription>Interactive variants and semantic badges</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}
              >
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="ghost">Ghost</Button>
                <Button loading>Loading</Button>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <Badge>Default</Badge>
                <Badge variant="success" dot>
                  Stable
                </Badge>
                <Badge variant="warning">Beta</Badge>
                <Badge variant="destructive">Deprecated</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inputs">
          <Card>
            <CardHeader>
              <CardTitle>Inputs & Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 360 }}>
                <div>
                  <Label htmlFor="demo-name">Full Name</Label>
                  <Input id="demo-name" placeholder="Ada Lovelace" />
                </div>
                <Progress value={72} label="Build Progress" showValue />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cards">
          <Card>
            <CardHeader>
              <CardTitle>ORBIT Ecosystem</CardTitle>
              <CardDescription>
                Accessible, themeable, production-ready UI primitives
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>All components support light & dark themes via CSS custom properties.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
