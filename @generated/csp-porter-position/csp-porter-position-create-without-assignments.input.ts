import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacilityCreateNestedOneWithoutPorterPositionsInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-porter-positions.input';
import { CspAdministrativeAreaCreateNestedOneWithoutPorterPositionsInput } from '../csp-administrative-area/csp-administrative-area-create-nested-one-without-porter-positions.input';

@InputType()
export class CspPorterPositionCreateWithoutAssignmentsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => Int, {nullable:true})
    maxActiveAssignments?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutPorterPositionsInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaCreateNestedOneWithoutPorterPositionsInput, {nullable:true})
    administrativeArea?: CspAdministrativeAreaCreateNestedOneWithoutPorterPositionsInput;
}
