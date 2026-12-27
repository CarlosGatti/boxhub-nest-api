import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateWithoutRequestLinksInput } from './csp-shift-handoff-create-without-request-links.input';

@InputType()
export class CspShiftHandoffCreateOrConnectWithoutRequestLinksInput {

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;

    @Field(() => CspShiftHandoffCreateWithoutRequestLinksInput, {nullable:false})
    @Type(() => CspShiftHandoffCreateWithoutRequestLinksInput)
    create!: CspShiftHandoffCreateWithoutRequestLinksInput;
}
