import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterPositionUpdateWithoutAdministrativeAreaInput } from './csp-porter-position-update-without-administrative-area.input';
import { CspPorterPositionCreateWithoutAdministrativeAreaInput } from './csp-porter-position-create-without-administrative-area.input';

@InputType()
export class CspPorterPositionUpsertWithWhereUniqueWithoutAdministrativeAreaInput {

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterPositionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspPorterPositionUpdateWithoutAdministrativeAreaInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateWithoutAdministrativeAreaInput)
    update!: CspPorterPositionUpdateWithoutAdministrativeAreaInput;

    @Field(() => CspPorterPositionCreateWithoutAdministrativeAreaInput, {nullable:false})
    @Type(() => CspPorterPositionCreateWithoutAdministrativeAreaInput)
    create!: CspPorterPositionCreateWithoutAdministrativeAreaInput;
}
