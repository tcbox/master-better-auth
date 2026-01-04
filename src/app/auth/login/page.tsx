import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignInTab from "./_components/Sign-In-Tab";
import SignUpTab from "./_components/Sign-Up-Tab";

export default function LoginPage() {
  return (
    <Tabs defaultValue="signin" className="max-auto w-full p-6">
      <TabsList>
        <TabsTrigger value="signin">Sign In</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>
      <Card>
        {/*  signin*/}
        <TabsContent value="signin">
          <CardHeader className=" text-4xl font-bold">
            <CardTitle>Sign In </CardTitle>
          </CardHeader>
          <CardContent>
            <SignInTab />
          </CardContent>
        </TabsContent>
        {/*  signup*/}
        <TabsContent value="signup">
          <CardHeader className=" text-4xl font-bold">
            <CardTitle>Sign Up </CardTitle>
          </CardHeader>
          <CardContent>
            <SignUpTab />
          </CardContent>
        </TabsContent>
      </Card>
    </Tabs>
  );
}
