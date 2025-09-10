import { Form } from "./Form"
import { ShowSOLBalance } from "./ShowSOLBalance"

export function TokenLaunchpad() {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Solana Token Launchpad</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Form />
                </div>
                <div className="lg:col-span-1">
                    <ShowSOLBalance />
                </div>
            </div>
        </div>
    )
}