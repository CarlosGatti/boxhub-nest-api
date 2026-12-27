import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberUpdateManyMutationInput } from './csp-facility-member-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberWhereInput } from './csp-facility-member-where.input';

@ArgsType()
export class UpdateManyCspFacilityMemberArgs {

    @Field(() => CspFacilityMemberUpdateManyMutationInput, {nullable:false})
    @Type(() => CspFacilityMemberUpdateManyMutationInput)
    data!: CspFacilityMemberUpdateManyMutationInput;

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    @Type(() => CspFacilityMemberWhereInput)
    where?: CspFacilityMemberWhereInput;
}
