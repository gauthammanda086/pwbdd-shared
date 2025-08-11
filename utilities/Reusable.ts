import { authenticator } from 'otplib';

const secret = 'JNBHMVC2G5CG26CMOE2DE43MIRXUO2SD';
const secretProd='JA2UCSBVPBRG2VCWMNEUIS2HGBJVIWRW';
const secretGoogle = 'd7yisz36cgf6nxkact7ew7kfxvzyqx4p';

export class Reusablecode{

//MFA code changed
    async getMFACode(){
        const now = Math.floor(Date.now() / 1000);
        const secondsIntoStep = now % 30;
        
        if (secondsIntoStep > 25) {
            console.log('Waiting for fresh MFA code...');
            await new Promise(resolve => setTimeout(resolve, (30 - secondsIntoStep + 2) * 1000));
        }
        
        const mfacode = authenticator.generate(secret);
        console.log(`MFA: ${mfacode} (${30 - (Math.floor(Date.now() / 1000) % 30)}s left)`);
        return mfacode;
        // const mfacode = authenticator.generate(secret);
        // return mfacode;
    }

    async getMFACodeGoogle(){
        const now = Math.floor(Date.now() / 1000);
        const secondsIntoStep = now % 30;
        
        if (secondsIntoStep > 25) {
            console.log('Waiting for fresh MFA code...');
            await new Promise(resolve => setTimeout(resolve, (30 - secondsIntoStep + 2) * 1000));
        }
        
        const mfacodeGoogle = authenticator.generate(secretGoogle);
        console.log(`MFA: ${mfacodeGoogle} (${30 - (Math.floor(Date.now() / 1000) % 30)}s left)`);
        return mfacodeGoogle;
        // const mfacode = authenticator.generate(secret);
        // return mfacode;
    }
}