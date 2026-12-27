import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaCreateWithoutPorterPositionsInput } from './csp-administrative-area-create-without-porter-positions.input';

@InputType()
export class CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput {

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:false})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    where!: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput)
    create!: CspAdministrativeAreaCreateWithoutPorterPositionsInput;
}
