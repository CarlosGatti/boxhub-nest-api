import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberUpdateWithoutUserInput } from './csp-facility-member-update-without-user.input';
import { CspFacilityMemberCreateWithoutUserInput } from './csp-facility-member-create-without-user.input';

@InputType()
export class CspFacilityMemberUpsertWithWhereUniqueWithoutUserInput {

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;

    @Field(() => CspFacilityMemberUpdateWithoutUserInput, {nullable:false})
    @Type(() => CspFacilityMemberUpdateWithoutUserInput)
    update!: CspFacilityMemberUpdateWithoutUserInput;

    @Field(() => CspFacilityMemberCreateWithoutUserInput, {nullable:false})
    @Type(() => CspFacilityMemberCreateWithoutUserInput)
    create!: CspFacilityMemberCreateWithoutUserInput;
}
