import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventType } from '../prisma/csp-porter-assignment-event-type.enum';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { UserCreateNestedOneWithoutCspPorterAssignmentEventsInput } from '../user/user-create-nested-one-without-csp-porter-assignment-events.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentEventCreateWithoutAssignmentInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspPorterAssignmentEventType, {nullable:false})
    eventType!: keyof typeof CspPorterAssignmentEventType;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    previousStatus?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    newStatus?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => Date, {nullable:true})
    occurredAt?: Date | string;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => String, {nullable:true})
    administrativeNote?: string;

    @Field(() => UserCreateNestedOneWithoutCspPorterAssignmentEventsInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspPorterAssignmentEventsInput)
    actor!: UserCreateNestedOneWithoutCspPorterAssignmentEventsInput;
}
