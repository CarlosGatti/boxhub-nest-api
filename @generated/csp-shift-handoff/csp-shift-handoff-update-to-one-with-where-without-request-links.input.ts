import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffUpdateWithoutRequestLinksInput } from './csp-shift-handoff-update-without-request-links.input';

@InputType()
export class CspShiftHandoffUpdateToOneWithWhereWithoutRequestLinksInput {

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffWhereInput)
    where?: CspShiftHandoffWhereInput;

    @Field(() => CspShiftHandoffUpdateWithoutRequestLinksInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateWithoutRequestLinksInput)
    data!: CspShiftHandoffUpdateWithoutRequestLinksInput;
}
