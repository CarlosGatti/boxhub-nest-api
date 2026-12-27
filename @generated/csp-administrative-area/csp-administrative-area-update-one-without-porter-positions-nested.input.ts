import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaCreateWithoutPorterPositionsInput } from './csp-administrative-area-create-without-porter-positions.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput } from './csp-administrative-area-create-or-connect-without-porter-positions.input';
import { CspAdministrativeAreaUpsertWithoutPorterPositionsInput } from './csp-administrative-area-upsert-without-porter-positions.input';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';
import { CspAdministrativeAreaUpdateToOneWithWhereWithoutPorterPositionsInput } from './csp-administrative-area-update-to-one-with-where-without-porter-positions.input';

@InputType()
export class CspAdministrativeAreaUpdateOneWithoutPorterPositionsNestedInput {

    @Field(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput)
    create?: CspAdministrativeAreaCreateWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput)
    connectOrCreate?: CspAdministrativeAreaCreateOrConnectWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaUpsertWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspAdministrativeAreaUpsertWithoutPorterPositionsInput)
    upsert?: CspAdministrativeAreaUpsertWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    disconnect?: CspAdministrativeAreaWhereInput;

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    delete?: CspAdministrativeAreaWhereInput;

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    connect?: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspAdministrativeAreaUpdateToOneWithWhereWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspAdministrativeAreaUpdateToOneWithWhereWithoutPorterPositionsInput)
    update?: CspAdministrativeAreaUpdateToOneWithWhereWithoutPorterPositionsInput;
}
