import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileCreateWithoutSessionsInput } from './csp-display-profile-create-without-sessions.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateOrConnectWithoutSessionsInput } from './csp-display-profile-create-or-connect-without-sessions.input';
import { CspDisplayProfileUpsertWithoutSessionsInput } from './csp-display-profile-upsert-without-sessions.input';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { CspDisplayProfileUpdateToOneWithWhereWithoutSessionsInput } from './csp-display-profile-update-to-one-with-where-without-sessions.input';

@InputType()
export class CspDisplayProfileUpdateOneRequiredWithoutSessionsNestedInput {

    @Field(() => CspDisplayProfileCreateWithoutSessionsInput, {nullable:true})
    @Type(() => CspDisplayProfileCreateWithoutSessionsInput)
    create?: CspDisplayProfileCreateWithoutSessionsInput;

    @Field(() => CspDisplayProfileCreateOrConnectWithoutSessionsInput, {nullable:true})
    @Type(() => CspDisplayProfileCreateOrConnectWithoutSessionsInput)
    connectOrCreate?: CspDisplayProfileCreateOrConnectWithoutSessionsInput;

    @Field(() => CspDisplayProfileUpsertWithoutSessionsInput, {nullable:true})
    @Type(() => CspDisplayProfileUpsertWithoutSessionsInput)
    upsert?: CspDisplayProfileUpsertWithoutSessionsInput;

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:true})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    connect?: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspDisplayProfileUpdateToOneWithWhereWithoutSessionsInput, {nullable:true})
    @Type(() => CspDisplayProfileUpdateToOneWithWhereWithoutSessionsInput)
    update?: CspDisplayProfileUpdateToOneWithWhereWithoutSessionsInput;
}
