import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberScalarWhereInput } from './csp-facility-member-scalar-where.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberUpdateManyMutationInput } from './csp-facility-member-update-many-mutation.input';

@InputType()
export class CspFacilityMemberUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspFacilityMemberScalarWhereInput, {nullable:false})
    @Type(() => CspFacilityMemberScalarWhereInput)
    where!: CspFacilityMemberScalarWhereInput;

    @Field(() => CspFacilityMemberUpdateManyMutationInput, {nullable:false})
    @Type(() => CspFacilityMemberUpdateManyMutationInput)
    data!: CspFacilityMemberUpdateManyMutationInput;
}
