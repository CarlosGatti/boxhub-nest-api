import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestEventUncheckedCreateNestedManyWithoutRequestInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-unchecked-create-nested-many-without-request.input';
import { CspShiftHandoffRequestUncheckedCreateNestedManyWithoutRequestInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-unchecked-create-nested-many-without-request.input';

@InputType()
export class CspDeescalationRequestUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    publicId!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    status?: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Date, {nullable:true})
    requestedAt?: Date | string;

    @Field(() => Int, {nullable:false})
    requestedByUserId!: number;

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

    @Field(() => CspDeescalationRequestEventUncheckedCreateNestedManyWithoutRequestInput, {nullable:true})
    events?: CspDeescalationRequestEventUncheckedCreateNestedManyWithoutRequestInput;

    @Field(() => CspShiftHandoffRequestUncheckedCreateNestedManyWithoutRequestInput, {nullable:true})
    handoffLinks?: CspShiftHandoffRequestUncheckedCreateNestedManyWithoutRequestInput;
}
