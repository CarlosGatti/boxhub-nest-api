import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacilityCreateNestedOneWithoutPodsInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-pods.input';

@InputType()
export class CspHousingPodCreateWithoutDayroomsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutPodsInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutPodsInput;
}
