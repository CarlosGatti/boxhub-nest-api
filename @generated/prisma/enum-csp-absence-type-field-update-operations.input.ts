import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAbsenceType } from './csp-absence-type.enum';

@InputType()
export class EnumCspAbsenceTypeFieldUpdateOperationsInput {

    @Field(() => CspAbsenceType, {nullable:true})
    set?: keyof typeof CspAbsenceType;
}
