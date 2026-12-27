import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from '../prisma/csp-inmate-record-status.enum';
import { CspHousingAssignmentUncheckedCreateNestedManyWithoutInmateInput } from '../csp-housing-assignment/csp-housing-assignment-unchecked-create-nested-many-without-inmate.input';
import { CspInmateTemporaryStatusUncheckedCreateNestedManyWithoutInmateInput } from '../csp-inmate-temporary-status/csp-inmate-temporary-status-unchecked-create-nested-many-without-inmate.input';
import { CspDeescalationRequestUncheckedCreateNestedManyWithoutInmateInput } from '../csp-deescalation-request/csp-deescalation-request-unchecked-create-nested-many-without-inmate.input';
import { CspPorterAssignmentUncheckedCreateNestedManyWithoutInmateInput } from '../csp-porter-assignment/csp-porter-assignment-unchecked-create-nested-many-without-inmate.input';

@InputType()
export class CspInmateUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    institutionalId!: string;

    @Field(() => String, {nullable:false})
    firstName!: string;

    @Field(() => String, {nullable:false})
    lastName!: string;

    @Field(() => CspInmateRecordStatus, {nullable:true})
    recordStatus?: keyof typeof CspInmateRecordStatus;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    archivedAt?: Date | string;

    @Field(() => CspHousingAssignmentUncheckedCreateNestedManyWithoutInmateInput, {nullable:true})
    assignments?: CspHousingAssignmentUncheckedCreateNestedManyWithoutInmateInput;

    @Field(() => CspInmateTemporaryStatusUncheckedCreateNestedManyWithoutInmateInput, {nullable:true})
    temporaryStatus?: CspInmateTemporaryStatusUncheckedCreateNestedManyWithoutInmateInput;

    @Field(() => CspDeescalationRequestUncheckedCreateNestedManyWithoutInmateInput, {nullable:true})
    requests?: CspDeescalationRequestUncheckedCreateNestedManyWithoutInmateInput;

    @Field(() => CspPorterAssignmentUncheckedCreateNestedManyWithoutInmateInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentUncheckedCreateNestedManyWithoutInmateInput;
}
