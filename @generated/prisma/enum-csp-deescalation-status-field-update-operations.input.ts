import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from './csp-deescalation-status.enum';

@InputType()
export class EnumCspDeescalationStatusFieldUpdateOperationsInput {

    @Field(() => CspDeescalationStatus, {nullable:true})
    set?: keyof typeof CspDeescalationStatus;
}
