import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaCreateWithoutPorterPositionsInput } from './csp-administrative-area-create-without-porter-positions.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput } from './csp-administrative-area-create-or-connect-without-porter-positions.input';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';

@InputType()
export class CspAdministrativeAreaCreateNestedOneWithoutPorterPositionsInput {

    @Field(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput)
    create?: CspAdministrativeAreaCreateWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput)
    connectOrCreate?: CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    connect?: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;
}
