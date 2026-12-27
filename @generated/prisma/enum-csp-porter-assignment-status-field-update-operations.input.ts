import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from './csp-porter-assignment-status.enum';

@InputType()
export class EnumCspPorterAssignmentStatusFieldUpdateOperationsInput {

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    set?: keyof typeof CspPorterAssignmentStatus;
}
