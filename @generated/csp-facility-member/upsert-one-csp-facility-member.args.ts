import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberCreateInput } from './csp-facility-member-create.input';
import { CspFacilityMemberUpdateInput } from './csp-facility-member-update.input';

@ArgsType()
export class UpsertOneCspFacilityMemberArgs {

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;

    @Field(() => CspFacilityMemberCreateInput, {nullable:false})
    @Type(() => CspFacilityMemberCreateInput)
    create!: CspFacilityMemberCreateInput;

    @Field(() => CspFacilityMemberUpdateInput, {nullable:false})
    @Type(() => CspFacilityMemberUpdateInput)
    update!: CspFacilityMemberUpdateInput;
}
