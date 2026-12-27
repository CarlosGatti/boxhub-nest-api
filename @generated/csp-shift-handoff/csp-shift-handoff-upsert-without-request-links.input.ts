import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffUpdateWithoutRequestLinksInput } from './csp-shift-handoff-update-without-request-links.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateWithoutRequestLinksInput } from './csp-shift-handoff-create-without-request-links.input';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';

@InputType()
export class CspShiftHandoffUpsertWithoutRequestLinksInput {

    @Field(() => CspShiftHandoffUpdateWithoutRequestLinksInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateWithoutRequestLinksInput)
    update!: CspShiftHandoffUpdateWithoutRequestLinksInput;

    @Field(() => CspShiftHandoffCreateWithoutRequestLinksInput, {nullable:false})
    @Type(() => CspShiftHandoffCreateWithoutRequestLinksInput)
    create!: CspShiftHandoffCreateWithoutRequestLinksInput;

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffWhereInput)
    where?: CspShiftHandoffWhereInput;
}
