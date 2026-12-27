import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspFacilityMemberOrThrowArgs {

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;
}
