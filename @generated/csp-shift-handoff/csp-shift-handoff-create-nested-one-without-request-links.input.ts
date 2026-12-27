import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateWithoutRequestLinksInput } from './csp-shift-handoff-create-without-request-links.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateOrConnectWithoutRequestLinksInput } from './csp-shift-handoff-create-or-connect-without-request-links.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';

@InputType()
export class CspShiftHandoffCreateNestedOneWithoutRequestLinksInput {

    @Field(() => CspShiftHandoffCreateWithoutRequestLinksInput, {nullable:true})
    @Type(() => CspShiftHandoffCreateWithoutRequestLinksInput)
    create?: CspShiftHandoffCreateWithoutRequestLinksInput;

    @Field(() => CspShiftHandoffCreateOrConnectWithoutRequestLinksInput, {nullable:true})
    @Type(() => CspShiftHandoffCreateOrConnectWithoutRequestLinksInput)
    connectOrCreate?: CspShiftHandoffCreateOrConnectWithoutRequestLinksInput;

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    connect?: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;
}
