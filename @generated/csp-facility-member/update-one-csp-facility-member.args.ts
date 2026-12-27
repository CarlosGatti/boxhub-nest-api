import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberUpdateInput } from './csp-facility-member-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';

@ArgsType()
export class UpdateOneCspFacilityMemberArgs {

    @Field(() => CspFacilityMemberUpdateInput, {nullable:false})
    @Type(() => CspFacilityMemberUpdateInput)
    data!: CspFacilityMemberUpdateInput;

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;
}
