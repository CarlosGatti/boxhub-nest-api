import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateManyCellInput } from './csp-housing-assignment-create-many-cell.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentCreateManyCellInputEnvelope {

    @Field(() => [CspHousingAssignmentCreateManyCellInput], {nullable:false})
    @Type(() => CspHousingAssignmentCreateManyCellInput)
    data!: Array<CspHousingAssignmentCreateManyCellInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
