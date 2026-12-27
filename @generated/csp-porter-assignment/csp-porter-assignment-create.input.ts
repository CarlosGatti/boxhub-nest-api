import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacilityCreateNestedOneWithoutPorterAssignmentsInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-porter-assignments.input';
import { CspPorterPositionCreateNestedOneWithoutAssignmentsInput } from '../csp-porter-position/csp-porter-position-create-nested-one-without-assignments.input';
import { CspInmateCreateNestedOneWithoutPorterAssignmentsInput } from '../csp-inmate/csp-inmate-create-nested-one-without-porter-assignments.input';
import { UserCreateNestedOneWithoutCspPorterAssignmentsAssignedInput } from '../user/user-create-nested-one-without-csp-porter-assignments-assigned.input';
import { Type } from 'class-transformer';
import { UserCreateNestedOneWithoutCspPorterAssignmentsEndedInput } from '../user/user-create-nested-one-without-csp-porter-assignments-ended.input';
import { CspPorterAssignmentCreateNestedOneWithoutReplacementForInput } from './csp-porter-assignment-create-nested-one-without-replacement-for.input';
import { CspPorterAssignmentCreateNestedManyWithoutReplacesAssignmentInput } from './csp-porter-assignment-create-nested-many-without-replaces-assignment.input';
import { CspPorterAssignmentEventCreateNestedManyWithoutAssignmentInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-create-nested-many-without-assignment.input';

@InputType()
export class CspPorterAssignmentCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    status?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Date, {nullable:false})
    voluntaryParticipationConfirmedAt!: Date | string;

    @Field(() => Date, {nullable:true})
    assignedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => String, {nullable:true})
    endReason?: string;

    @Field(() => String, {nullable:true})
    administrativeNote?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutPorterAssignmentsInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutPorterAssignmentsInput;

    @Field(() => CspPorterPositionCreateNestedOneWithoutAssignmentsInput, {nullable:false})
    position!: CspPorterPositionCreateNestedOneWithoutAssignmentsInput;

    @Field(() => CspInmateCreateNestedOneWithoutPorterAssignmentsInput, {nullable:false})
    inmate!: CspInmateCreateNestedOneWithoutPorterAssignmentsInput;

    @Field(() => UserCreateNestedOneWithoutCspPorterAssignmentsAssignedInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspPorterAssignmentsAssignedInput)
    assignedBy!: UserCreateNestedOneWithoutCspPorterAssignmentsAssignedInput;

    @Field(() => UserCreateNestedOneWithoutCspPorterAssignmentsEndedInput, {nullable:true})
    @Type(() => UserCreateNestedOneWithoutCspPorterAssignmentsEndedInput)
    endedBy?: UserCreateNestedOneWithoutCspPorterAssignmentsEndedInput;

    @Field(() => CspPorterAssignmentCreateNestedOneWithoutReplacementForInput, {nullable:true})
    replacesAssignment?: CspPorterAssignmentCreateNestedOneWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentCreateNestedManyWithoutReplacesAssignmentInput, {nullable:true})
    replacementFor?: CspPorterAssignmentCreateNestedManyWithoutReplacesAssignmentInput;

    @Field(() => CspPorterAssignmentEventCreateNestedManyWithoutAssignmentInput, {nullable:true})
    events?: CspPorterAssignmentEventCreateNestedManyWithoutAssignmentInput;
}
