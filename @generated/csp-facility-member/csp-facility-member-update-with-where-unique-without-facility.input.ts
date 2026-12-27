import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberUpdateWithoutFacilityInput } from './csp-facility-member-update-without-facility.input';

@InputType()
export class CspFacilityMemberUpdateWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;

    @Field(() => CspFacilityMemberUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspFacilityMemberUpdateWithoutFacilityInput)
    data!: CspFacilityMemberUpdateWithoutFacilityInput;
}
