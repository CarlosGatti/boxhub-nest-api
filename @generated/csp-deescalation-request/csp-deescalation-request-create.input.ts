import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacilityCreateNestedOneWithoutRequestsInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-requests.input';
import { CspInmateCreateNestedOneWithoutRequestsInput } from '../csp-inmate/csp-inmate-create-nested-one-without-requests.input';
import { UserCreateNestedOneWithoutCspDeescalationRequestsCreatedInput } from '../user/user-create-nested-one-without-csp-deescalation-requests-created.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventCreateNestedManyWithoutRequestInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-create-nested-many-without-request.input';
import { CspShiftHandoffRequestCreateNestedManyWithoutRequestInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-create-nested-many-without-request.input';

@InputType()
export class CspDeescalationRequestCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    publicId!: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    status?: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Date, {nullable:true})
    requestedAt?: Date | string;

    @Field(() => String, {nullable:true})
    assignedTeamLabel?: string;

    @Field(() => Date, {nullable:true})
    reviewedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    completedAt?: Date | string;

    @Field(() => String, {nullable:true})
    administrativeNote?: string;

    @Field(() => String, {nullable:true})
    createdShiftCode?: string;

    @Field(() => String, {nullable:true})
    responsibleTeamLabel?: string;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutRequestsInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutRequestsInput;

    @Field(() => CspInmateCreateNestedOneWithoutRequestsInput, {nullable:false})
    inmate!: CspInmateCreateNestedOneWithoutRequestsInput;

    @Field(() => UserCreateNestedOneWithoutCspDeescalationRequestsCreatedInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspDeescalationRequestsCreatedInput)
    requestedBy!: UserCreateNestedOneWithoutCspDeescalationRequestsCreatedInput;

    @Field(() => CspDeescalationRequestEventCreateNestedManyWithoutRequestInput, {nullable:true})
    events?: CspDeescalationRequestEventCreateNestedManyWithoutRequestInput;

    @Field(() => CspShiftHandoffRequestCreateNestedManyWithoutRequestInput, {nullable:true})
    handoffLinks?: CspShiftHandoffRequestCreateNestedManyWithoutRequestInput;
}
