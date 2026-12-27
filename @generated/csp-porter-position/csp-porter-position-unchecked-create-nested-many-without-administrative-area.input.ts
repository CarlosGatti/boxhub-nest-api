import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateWithoutAdministrativeAreaInput } from './csp-porter-position-create-without-administrative-area.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput } from './csp-porter-position-create-or-connect-without-administrative-area.input';
import { CspPorterPositionCreateManyAdministrativeAreaInputEnvelope } from './csp-porter-position-create-many-administrative-area-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';

@InputType()
export class CspPorterPositionUncheckedCreateNestedManyWithoutAdministrativeAreaInput {

    @Field(() => [CspPorterPositionCreateWithoutAdministrativeAreaInput], {nullable:true})
    @Type(() => CspPorterPositionCreateWithoutAdministrativeAreaInput)
    create?: Array<CspPorterPositionCreateWithoutAdministrativeAreaInput>;

    @Field(() => [CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput], {nullable:true})
    @Type(() => CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput)
    connectOrCreate?: Array<CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput>;

    @Field(() => CspPorterPositionCreateManyAdministrativeAreaInputEnvelope, {nullable:true})
    @Type(() => CspPorterPositionCreateManyAdministrativeAreaInputEnvelope)
    createMany?: CspPorterPositionCreateManyAdministrativeAreaInputEnvelope;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;
}
