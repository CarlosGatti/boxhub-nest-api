import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from '../prisma/csp-inmate-record-status.enum';
import { CspOperationsFacilityCreateNestedOneWithoutInmatesInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-inmates.input';
import { CspHousingAssignmentCreateNestedManyWithoutInmateInput } from '../csp-housing-assignment/csp-housing-assignment-create-nested-many-without-inmate.input';
import { CspInmateTemporaryStatusCreateNestedManyWithoutInmateInput } from '../csp-inmate-temporary-status/csp-inmate-temporary-status-create-nested-many-without-inmate.input';
import { CspDeescalationRequestCreateNestedManyWithoutInmateInput } from '../csp-deescalation-request/csp-deescalation-request-create-nested-many-without-inmate.input';
import { CspPorterAssignmentCreateNestedManyWithoutInmateInput } from '../csp-porter-assignment/csp-porter-assignment-create-nested-many-without-inmate.input';

@InputType()
export class CspInmateCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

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

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutInmatesInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutInmatesInput;

    @Field(() => CspHousingAssignmentCreateNestedManyWithoutInmateInput, {nullable:true})
    assignments?: CspHousingAssignmentCreateNestedManyWithoutInmateInput;

    @Field(() => CspInmateTemporaryStatusCreateNestedManyWithoutInmateInput, {nullable:true})
    temporaryStatus?: CspInmateTemporaryStatusCreateNestedManyWithoutInmateInput;

    @Field(() => CspDeescalationRequestCreateNestedManyWithoutInmateInput, {nullable:true})
    requests?: CspDeescalationRequestCreateNestedManyWithoutInmateInput;

    @Field(() => CspPorterAssignmentCreateNestedManyWithoutInmateInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentCreateNestedManyWithoutInmateInput;
}
