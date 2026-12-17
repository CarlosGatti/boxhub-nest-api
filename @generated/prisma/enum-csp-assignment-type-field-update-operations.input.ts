import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAssignmentType } from './csp-assignment-type.enum';

@InputType()
export class EnumCspAssignmentTypeFieldUpdateOperationsInput {

    @Field(() => CspAssignmentType, {nullable:true})
    set?: keyof typeof CspAssignmentType;
}
