import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterPositionUpdateWithoutFacilityInput } from './csp-porter-position-update-without-facility.input';
import { CspPorterPositionCreateWithoutFacilityInput } from './csp-porter-position-create-without-facility.input';

@InputType()
export class CspPorterPositionUpsertWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterPositionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspPorterPositionUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateWithoutFacilityInput)
    update!: CspPorterPositionUpdateWithoutFacilityInput;

    @Field(() => CspPorterPositionCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterPositionCreateWithoutFacilityInput)
    create!: CspPorterPositionCreateWithoutFacilityInput;
}
