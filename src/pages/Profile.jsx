import { Container, Tabs, Tab, Form, Button, Table } from "react-bootstrap";

const Profile = () => {
  return (

    <Container className="py-4">
      <h3>My Account</h3>

      <Tabs defaultActiveKey="profile" className="mb-3">
        <Tab eventKey="profile" title="Profile">
          <Form>
            <Form.Control className="mb-2" placeholder="First Name" />
            <Form.Control className="mb-2" placeholder="last Name" />
            <Form.Control className="mb-2" placeholder="Address" />
            <Form.Control className="mb-2" placeholder="Number" />
            <Form.Control className="mb-2" placeholder="Date Of Birth" />
            <Form.Control className="mb-2" placeholder="Email" />
            <Button>Update</Button>
          </Form>
        </Tab>

        <Tab eventKey="password" title="Change Password">
          <Form>
            <Form.Control className="mb-2" placeholder="Old Password" />
            <Form.Control className="mb-2" placeholder="New Password" />
            <Button>Change Password</Button>
          </Form>
        </Tab>

        <Tab eventKey="orders" title="Orders">
          <Table bordered>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#123</td>
                <td>Delivered</td>
              </tr>
            </tbody>
          </Table>
        </Tab>
      </Tabs>
    </Container>

  )
}

export default Profile
