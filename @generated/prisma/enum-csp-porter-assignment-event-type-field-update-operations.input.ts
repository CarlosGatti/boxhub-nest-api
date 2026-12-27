import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventType } from './csp-porter-assignment-event-type.enum';

@InputType()
export class EnumCspPorterAssignmentEventTypeFieldUpdateOperationsInput {

    @Field(() => CspPorterAssignmentEventType, {nullable:true})
    set?: keyof typeof CspPorterAssignmentEventType;
}
