import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from './csp-inmate-record-status.enum';

@InputType()
export class EnumCspInmateRecordStatusFieldUpdateOperationsInput {

    @Field(() => CspInmateRecordStatus, {nullable:true})
    set?: keyof typeof CspInmateRecordStatus;
}
